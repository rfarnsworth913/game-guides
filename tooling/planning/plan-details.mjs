import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { referenceTarget } from './reference-material.mjs';

// These are proposed files, not files created by generating the plans.
const newFiles = {
    'AR-LNT': [
        '../eslint-config-personal/eslint/eslint-config-vitest.mjs',
        '../eslint-config-personal/eslint/rules-vitest.mjs',
        '../eslint-config-personal/test/config.test.mjs',
        'tooling/eslint/shared-config.test.mjs',
    ],
    'GL-NAS': ['deploy/nas/compose.yml','deploy/nas/.env.example','projects/middleware/Dockerfile'],
    'GL-REL': ['CHANGELOG.md', '.github/release.yml', '.github/workflows/release.yml', 'docs/operations/release-policy.md', 'docs/operations/release-manifest.schema.json'],
    'GL-CRON': ['deploy/nas/run-parsers.sh'],
    'GL-SYNC': ['projects/middleware/scripts/publish-shared-catalog.ts'],
};

const typeActions = {
    'AR-T01-001': ['Read the current GameDocument and GameRegistration declarations.', 'Record the existing fields without resetting their completed baseline.'],
    'AR-T01-002': ['Map the stored game document to its API responses.', 'Identify the owner of game identity, configuration and derived display values.', 'Record the contract boundary before changing consumers.'],
    'AR-T01-003': ['Match each content array to an existing domain type.', 'Replace unknown[] in GameDocument.content.', 'Update validators and affected imports.', 'Round-trip representative saved documents.'],
    'AR-T01-004': ['Define missing feature keys as disabled.', 'Preserve empty arrays for enabled features.', 'Test enabling and disabling without deleting content.'],
    'AR-T01-005': ['Define game visibility and feature visibility separately.', 'Check feature-map keys against embedded feature values.', 'Update the shared declarations and API validators.'],
    'AR-T01-006': ['Name configuration, content and schema revisions.', 'Identify which revision protects each write.', 'Add stale-write fixtures for those boundaries.'],
    'AR-T01-007': ['Keep version identifiers as strings.', 'Test 1.0, 1.10 and named versions.', 'Preserve unknown release dates without inventing a value.'],
    'AR-T01-008': ['Specify old-to-new field mappings.', 'Create dry-run and rollback fixtures.', 'Preserve game IDs, content IDs and personal progress.', 'Require a verified backup before applying real data changes.'],
    'AR-T01-009': ['Align runtime validation with the agreed types.', 'Reject invalid feature keys and visibility values.', 'Round-trip persistence and API payloads.'],
    'AR-T01-010': ['Review every listed Game Overview consumer.', 'Run relevant migration and compatibility tests.', 'Run project type checks.', 'Record decisions in the type tracker and current implementation status.'],
    'AR-T02-001': ['List exported declarations in every type file.', 'Record consumers and supporting validators.', 'Identify duplicate names and mixed responsibilities.'],
    'AR-T02-002': ['Separate shared definitions from account instances.', 'Document the owner of every stored field.', 'Test that shared imports cannot overwrite personal state.'],
    'AR-T02-003': ['Define material identities, quantities and categories.', 'Separate catalog definitions from owned counts.', 'Document any temporary Entry adapters.'],
    'AR-T02-004': ['Reuse existing equipment definitions and owned-copy IDs.', 'Separate weapon definitions from equipped instances.', 'Express game-specific slot and progression rules.'],
    'AR-T02-005': ['Separate shared character definitions from personal builds.', 'Review artwork, skills, ranks and experience costs against the shared character rules.', 'Round-trip incomplete imports through unrelated saves.', 'Preserve metadata, artwork, role IDs and review flags when rarity is unknown.', 'Preserve story and planner character references.'],
    'AR-T02-006': ['Review canonical events.type.ts, enum authority and current consumers.', 'Separate broad type, subtype, recurrence, availability and retention.', 'Specify definitions, occurrences, server reset clocks and personal assignments.', 'Define per-game classification labels and source mappings.', 'Reuse stable content groups and row IDs for event objectives.', 'Preserve migration backups and read-only guest-progress recovery.'],
    'AR-T02-007': ['Define row, header and route identities.', 'Define requirements and progression roles.', 'Preserve stored completion keys through adapters.'],
    'AR-T02-008': ['Separate team definitions, plans and farming projections.', 'Identify editable account goals.', 'Keep calculated shortages out of authoritative inventory counts.'],
    'AR-T02-009': ['Define revision fields on write requests.', 'Define recoverable conflict responses.', 'Keep ownership authority on the server.'],
    'AR-T02-010': ['Review every shared declaration and listed consumer.', 'Link each boundary type to its runtime validator.', 'Run old-save compatibility fixtures.', 'Publish the agreed contract map.'],
    'AR-T03-001': ['Choose domain folders for declarations and constants.', 'Choose locations for pure helpers and adapters.', 'Record naming rules before moving files.'],
    'AR-T03-002': ['Move one domain at a time.', 'Update imports and public exports.', 'Retain temporary compatibility shims where required.'],
    'AR-T03-003': ['List remaining Entry consumers.', 'Move each consumer through an explicit adapter.', 'Give the compatibility type an evidence-based retirement condition.'],
    'AR-T03-004': ['Find repeated feature, event, icon and date definitions.', 'Choose one authority for each concern.', 'Update consumers and remove proven duplicates.'],
    'AR-T03-005': ['Review barrel exports.', 'Check import cycles.', 'Keep backend and Angular runtime code out of shared declarations.'],
    'AR-T03-006': ['Identify external JSON, storage and database boundaries.', 'Validate unknown input at each boundary.', 'Replace unchecked casts with validated conversions.'],
    'AR-T03-007': ['Find unsafe any values and unknown-to-domain assertions.', 'Add narrow predicates for external payloads.', 'Keep unresolved payloads unknown until validated.'],
    'AR-T03-008': ['Move per-game limits and progression rules into shared configuration.', 'Remove duplicated UI assumptions.', 'Test unsupported and missing-rule cases.'],
    'AR-T03-009': ['Verify @lib and @common resolution in each project.', 'Update lint and test TSConfigs after moves.', 'Check the packaged application and parser imports.'],
    'AR-T03-010': ['Review the declaration and constant file lists.', 'Run lint, type checks, tests and builds.', 'Record unresolved compatibility exceptions.', 'Approve stable contracts before parser or feature refactoring.'],
};

/** Short acceptance bullets; archived reference text remains unchanged. */
export function acceptanceItems(text) {
    return text.split(/;\s+|\.\s+(?=[A-Z])/).map(value=>value.trim().replace(/\.$/, '')).filter(Boolean);
}

export function actionsFor(task) {
    return typeActions[task.id] ?? acceptanceItems(task.doneWhen).map(value=>value+'.');
}

/** Expand source scopes into exact paths. Managed data is not a code-edit list. */
export function phaseFileLists(root, sections, files, references) {
    const result={};
    for(const phase of sections) {
        const paths=new Map();
        const add=(path,role)=>paths.set(path,{path,role,exists:existsSync(resolve(root,path))});
        for(const scope of phase.scopes) {
            if (scope.startsWith('docs/work-plans/') && files.some(file => file.path === scope && file.kind === 'planning-output')) {
                paths.set(scope, { path: scope, role: 'Review generated tracker', exists: true });
                continue;
            }
            const replacement=referenceTarget(scope,references);
            if(replacement){add('docs/work-plans/'+replacement.split('#')[0],'Regenerate reference chapter');continue;}
            if(scope.startsWith('../')){add(scope,'Update shared package');continue;}
            const matches=files.filter(file=>file.kind==='maintained' && (file.path===scope||file.path.startsWith(scope.replace(/\/$/,'')+'/')));
            for(const file of matches)add(file.path,'Planned edit / compatibility check');
            if(!matches.length && existsSync(resolve(root,scope)) && files.some(file=>file.path===scope))add(scope,'Review contract only');
        }
        // Game Overview changes affect named contract imports beyond the owning folder.
        if(phase.key==='AR-T01')for(const file of files.filter(file=>file.kind==='maintained' && file.path.endsWith('.ts'))) {
            if(/\b(?:GameDocument|GameConfiguration|GameFeatureConfig|GameVisibility|GameRegistration)\b/.test(readFileSync(resolve(root,file.path),'utf8')))add(file.path,'Update affected contract consumer');
        }
        if(phase.key==='AR-T02')for(const file of files.filter(file=>file.kind==='maintained' && file.path.endsWith('.ts'))) {
            if(/\bexport\s+(?:type|interface|enum)\s/.test(readFileSync(resolve(root,file.path),'utf8')))add(file.path,'Review exported declaration; update affected contracts');
        }
        for(const path of newFiles[phase.key]??[])add(path,existsSync(resolve(root,path))?'Planned edit':'Proposed new file');
        result[phase.key]=[...paths.values()].sort((a,b)=>a.path.localeCompare(b.path));
    }
    return result;
}

export function renderFileList(phase, fileLists) {
    const files=fileLists[phase.key];
    return [
        `<a id="files-${phase.key.toLowerCase()}"></a>`,
        `<details><summary>Individual files for ${phase.key} (${files.length})</summary>`, '',
        ...files.map(file=>`- [${file.path}](../../${file.path}) — ${file.role}${file.exists?'':' (not created yet)'}.`),
        ...(files.length?[]:['- No code edits are preassigned. Review the file-coverage inventory and record exact paths before implementation.']), '', '</details>', '',
    ].join('\n');
}

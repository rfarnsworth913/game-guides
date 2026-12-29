import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
    selector: "gg-error-page",
    imports: [RouterLink],
    templateUrl: "./error-page.html",
    styleUrl: "./error-pages.scss",
})
export class ErrorPage {
    readonly canRetry = window.location.pathname !== '/error';
    retry(): void {window.location.reload();}
}

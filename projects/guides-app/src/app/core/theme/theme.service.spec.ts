import { ThemeService } from "./theme.service";


describe("ThemeService", () => {

    // Test configuration -----------------------------------------------------
    const themeID = "gg-theme";

    let getItemMock: ReturnType<typeof vi.fn>;
    let setItemMock: ReturnType<typeof vi.fn>;

    /**
     * Sets up a mock for localStorage with getItem and setItem spies.
     */
    function setupLocalStorage (): void {
        getItemMock = vi.fn();
        setItemMock = vi.fn();

        const localStorageMock = {
            getItem: getItemMock,
            setItem: setItemMock,
            removeItem: vi.fn(),
            clear: vi.fn(),
            key: vi.fn(),
            length: 0,
        };

        Object.defineProperty(window, "localStorage", {
            configurable: true,
            value: localStorageMock
        });

        Object.defineProperty(globalThis, "localStorage", {
            configurable: true,
            value: localStorageMock
        });
    }

    /**
     * Sets up a mock for window.matchMedia with the specified prefers-color-scheme.
     */
    function setupMatchMedia (prefersDark: boolean): void {
        Object.defineProperty(window, "matchMedia", {
            configurable: true,
            writable: true,
            value: vi.fn().mockImplementation((query: string) => ({
                matches: query === "(prefers-color-scheme: dark)" ? prefersDark : false,
                media: query,
                onchange: null,
                addListener: vi.fn(),
                removeListener: vi.fn(),
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                dispatchEvent: vi.fn(),
            }))
        });
    }

    /**
     * Creates an instance of ThemeService with mocked localStorage and matchMedia.
     *
     * @param savedTheme  - The theme value to be returned by localStorage.getItem.
     * @param prefersDark - Whether the system prefers a dark color scheme.
     * @returns           A new instance of ThemeService.
     */
    function createService (savedTheme: string | null, prefersDark = false): ThemeService {
        setupLocalStorage();
        setupMatchMedia(prefersDark);
        getItemMock.mockImplementation((key: string) => new Map([[themeID, savedTheme]]).get(key) ?? null);

        return new ThemeService();
    }

    beforeEach(() => {
        vi.restoreAllMocks();

        const root = document.documentElement;
        root.classList.remove("theme-light", "theme-dark");
        root.removeAttribute("data-theme");
    });


    describe("localstorage interactions", () => {
        it("returns light when localStorage has light", () => {
            const service = createService("light");
            expect(service.getTheme()).toBe("light");
        });

        it("returns dark when localStorage has dark", () => {
            const service = createService("dark");
            expect(service.getTheme()).toBe("dark");
        });

        it("falls back to dark when localStorage has unknown theme and system prefers dark", () => {
            const service = createService("unknown", true);
            expect(service.getTheme()).toBe("dark");
        });

        it("defaults to dark when no valid preference exists, independent of the OS", () => {
            const service = createService("unknown", false);
            expect(service.getTheme()).toBe("dark");
        });
    });


    describe("page interaction handling", () => {
        it("setTheme updates active theme, stores value, and updates root classes", () => {
            const service = createService("light");
            const root = document.documentElement;
            root.classList.add("theme-light");

            service.setTheme("dark");

            expect(service.getTheme()).toBe("dark");
            expect(setItemMock).toHaveBeenCalledWith(themeID, "dark");
            expect(root.classList.contains("theme-light")).toBe(false);
            expect(root.classList.contains("theme-dark")).toBe(true);
            expect(root.getAttribute("data-theme")).toBe("dark");
        });

        it("toggleTheme switches from light to dark", () => {
            const service = createService("light");

            service.toggleTheme();

            expect(service.getTheme()).toBe("dark");
            expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
        });

        it("toggleTheme switches from dark to light", () => {
            const service = createService("dark");

            service.toggleTheme();

            expect(service.getTheme()).toBe("light");
            expect(document.documentElement.getAttribute("data-theme")).toBe("light");
        });

        it("initializeTheme applies the resolved initial theme to DOM", () => {
            const service = createService("dark");

            service.initializeTheme();

            expect(service.getTheme()).toBe("dark");
            expect(document.documentElement.classList.contains("theme-dark")).toBe(true);
            expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
        });

        it("initializeTheme handles unknown saved theme by applying fallback", () => {
            const service = createService("unknown", false);

            service.initializeTheme();

            expect(service.getTheme()).toBe("dark");
            expect(document.documentElement.classList.contains("theme-dark")).toBe(true);
            expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
        });
    });

    it("keeps appearance and game selection independent", () => {
        const service = createService("dark");
        service.setGame("genshin");
        expect(service.getTheme()).toBe("dark");
        expect(setItemMock).not.toHaveBeenCalledWith("gg-game", "genshin");
        service.setTheme("light");
        expect(service.game()).toBe("genshin");
        expect(document.documentElement.dataset["game"]).toBe("genshin");
        expect(document.documentElement.style.colorScheme).toBe("light");
    });
    it('applies a saved highlight with readable button text and restores theme defaults', () => {
        const service = createService('dark');
        service.setGame('genshin', '#ffffff');
        expect(document.documentElement.style.getPropertyValue('--color-game-accent')).toBe('rgba(255, 255, 255, 1)');
        expect(document.documentElement.style.getPropertyValue('--color-on-primary')).toBe('rgba(0, 0, 0, 1)');
        service.setTheme('light');
        expect(document.documentElement.style.getPropertyValue('--color-game-accent')).toBe('rgba(255, 255, 255, 1)');
        service.setGame('default', 'rgba(0, 0, 0, 1)');
        expect(document.documentElement.style.getPropertyValue('--color-on-primary')).toBe('rgba(255, 255, 255, 1)');
        service.setGame('genshin');
        expect(document.documentElement.style.getPropertyValue('--color-game-accent')).toBe('');
        expect(document.documentElement.style.getPropertyValue('--color-on-primary')).toBe('');
    });

    it("follows system changes only while System is selected", () => {
        const service = createService('system', true);
        const media = vi.mocked(window.matchMedia).mock.results[0].value as MediaQueryList;
        const changed = vi.mocked(media.addEventListener).mock.calls[0][1] as () => void;
        expect(service.theme()).toBe('dark');
        Object.defineProperty(media, 'matches', { value: false, configurable: true });
        changed();
        expect(service.theme()).toBe('light');
        expect(service.preference()).toBe('system');
        service.setPreference('dark');
        changed();
        expect(service.theme()).toBe('dark');
        expect(setItemMock).toHaveBeenCalledWith(themeID, 'dark');
        service.ngOnDestroy();
        expect(media.removeEventListener).toHaveBeenCalledWith('change', changed);
    });

    it("keeps the current tab's initial accent even when another game was saved", () => {
        createService("dark");
        getItemMock.mockImplementation((key: string) => key === "gg-game" ? "wuwa" : "dark");
        document.documentElement.dataset["game"] = "nte";
        expect(new ThemeService().game()).toBe("nte");
        document.documentElement.dataset["game"] = "unknown";
        expect(new ThemeService().game()).toBe("default");
        document.documentElement.dataset["game"] = "default";
    });

    it("still initializes and switches when storage is blocked", () => {
        createService(null);
        getItemMock.mockImplementation(() => { throw new Error("Blocked"); });
        setItemMock.mockImplementation(() => { throw new Error("Blocked"); });
        const service = new ThemeService();
        expect(() => service.initializeTheme()).not.toThrow();
        expect(service.theme()).toBe("dark");
        expect(() => service.setTheme("light")).not.toThrow();
        expect(() => service.setGame("zzz")).not.toThrow();
        expect(document.documentElement.dataset["theme"]).toBe("light");
        expect(document.documentElement.dataset["game"]).toBe("zzz");
    });

});

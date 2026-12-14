export class PlatformService {

    public static get isElectron(): boolean {
        return typeof window.electronAPI !== 'undefined';
    }

    public static get isWeb(): boolean {
        return !this.isElectron;
    }
}
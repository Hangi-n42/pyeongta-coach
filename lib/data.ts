// Classic script packs also work from a downloaded ZIP, without fetch or a server.
declare global {
  interface Window {
    COACH_DATA: Record<string, unknown>;
  }
}
export const asset = (key: string) => window.COACH_DATA[key] as string;
export const sprite = (name: string) => 'url(' + asset('sprite/' + name) + ')';

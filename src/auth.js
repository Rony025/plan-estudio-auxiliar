export const authConfig = {
  enabled: false,
  provider: 'local',
};

export function canAccessApp() {
  return !authConfig.enabled;
}

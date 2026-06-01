export const handleConnectorWebhook = (provider: string, payload: unknown) => {
  return { provider, accepted: true, payload };
};

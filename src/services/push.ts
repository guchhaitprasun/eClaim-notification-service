// Stub push sender — wire in FCM/APNs/Azure Notification Hubs as needed.
export async function sendPush(to: string, title: string, body: string, data?: Record<string, any>) {
  // In a real implementation, you'd call the push provider SDK here.
  // For now, we just log and return a pseudo id.
  const id = `push_${Date.now()}`;
  console.log('PUSH ->', { to, title, body, data });
  return id;
}

import { ChatScreen } from "../../src/features/chat/components/ChatScreen";

export default function ChatTab() {
  // For demo: Messaging a system/admin account
  const recipientId = "system_admin_id"; // In a real app, this would come from a user list
  const recipientEmail = "admin@mpinauth.com";

  return (
    <ChatScreen recipientId={recipientId} recipientEmail={recipientEmail} />
  );
}

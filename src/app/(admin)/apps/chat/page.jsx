import React from 'react';
import { Row } from 'react-bootstrap';
import ChatApp from './components/ChatApp';
import PageTitle from '@/components/PageTitle';
import { ChatProvider } from '@/context/useChatContext';
const ChatPage = () => {
  return <>
      <PageTitle title="Chat" subName='Apps' />
      <Row className="g-1">
        <ChatProvider>
          <ChatApp />
        </ChatProvider>
      </Row>
    </>;
};
export default ChatPage;
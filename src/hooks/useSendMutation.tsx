import { useMutation } from '@apollo/client';
import { SEND_MESSAGE_MUTATION } from '../queries/messages';

export const useSendMutation = () => {
  const [sendMessage, { loading: sending }] = useMutation(SEND_MESSAGE_MUTATION);

  return {
    sendMessage,
    sending
  };
};

import { useSubscription } from "@apollo/client";
import { MESSAGE_ADDED_SUBSCRIPTION } from "../queries/messages";

export const useNewMessageSubscription = () => {
  useSubscription(MESSAGE_ADDED_SUBSCRIPTION, {
    onData: ({ data, client }) => {
      const newMessage = data?.data?.messageAdded;
      if (!newMessage) return;
      console.log("New message received via subscription:", newMessage);
      client.cache.modify({
        fields: {
          messages(existing = {}) {
            const newEdge = {
              __typename: "MessageEdge",
              node: newMessage,
              cursor: newMessage.id,
            };
            
            return {
              ...existing,
              edges: [ ...(existing.edges || []), ...[newEdge]],
            };
          },
        },
      });
    },
  });
}
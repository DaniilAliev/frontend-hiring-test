import { useSubscription } from "@apollo/client";
import { MESSAGE_UPDATED_SUBSCRIPTION } from "../queries/messages";
import { MessageEdge } from "../../__generated__/resolvers-types";

export const useUpdateMessageSubscription = () => {
  useSubscription(MESSAGE_UPDATED_SUBSCRIPTION, {
    onData: ({ data, client }) => {
      const updatedMessage = data?.data?.messageUpdated;
      if (!updatedMessage) return;
      client.cache.modify({
        fields: {
          messages(existing = {}) {
            const edges = existing.edges || [];
            return {
              ...existing,
              edges: edges.map((edge: MessageEdge) => {
                if (edge.node.id === updatedMessage.id) {
                  if (new Date(edge.node.updatedAt) <= new Date(updatedMessage.updatedAt)) {
                    return edge;
                  }
                  return { ...edge, node: { ...edge.node, ...updatedMessage } };
                }
                return edge;
              }),
            };
          },
        },
      });
    },
  });
}
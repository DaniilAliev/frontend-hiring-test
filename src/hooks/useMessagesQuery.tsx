import { useQuery } from "@apollo/client";
import { useState } from "react";
import { MESSAGES_QUERY } from "../queries/messages";
import {
  MessageEdge,
  type Message,
} from "../../__generated__/resolvers-types";

export const useMessagesQuery = () => {
      const [paginationNumber, setPaginationNumber] = useState(10);
      const { data, loading, error, fetchMore } = useQuery(MESSAGES_QUERY, {
        variables: { first: paginationNumber },
        notifyOnNetworkStatusChange: true,
      });
    
      const messages: Message[] =
        data?.messages?.edges?.map((edge: MessageEdge) => edge.node) || [];
      const pageInfo = data?.messages?.pageInfo;
    
      const handleLoadMore = () => {
        setPaginationNumber((prev) => prev + 10);
        if (pageInfo?.hasNextPage && pageInfo.endCursor) {
          fetchMore({
            variables: { after: pageInfo.endCursor, first: paginationNumber},
            updateQuery: (prev, { fetchMoreResult }) => {
              if (!fetchMoreResult) return prev;
              return {
                messages: {
                  ...fetchMoreResult.messages,
                  edges: [
                    ...fetchMoreResult.messages.edges,
                  ],
                },
              };
            },
          });
        }
      };

      return { messages, loading, error, handleLoadMore, pageInfo };
}
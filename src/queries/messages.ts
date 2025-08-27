import { gql } from "@apollo/client";

export const MESSAGES_QUERY = gql`
  query Messages($first: Int) {
    messages(first: $first) {
      edges {
        node {
          id
          text
          status
          updatedAt
          sender
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

export const SEND_MESSAGE_MUTATION = gql`
  mutation SendMessage($text: String!) {
    sendMessage(text: $text) {
      id
      text
      status
      updatedAt
      sender
    }
  }
`;

export const MESSAGE_ADDED_SUBSCRIPTION = gql`
  subscription {
    messageAdded {
      id
      text
      status
      updatedAt
      sender
    }
  }
`;

export const MESSAGE_UPDATED_SUBSCRIPTION = gql`
  subscription {
    messageUpdated {
      id
      text
      status
      updatedAt
      sender
    }
  }
`;
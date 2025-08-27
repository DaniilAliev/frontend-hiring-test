import React, { useState } from "react";
import { ItemContent, Virtuoso } from "react-virtuoso";
import cn from "clsx";
import {
  MessageSender,
  type Message,
} from "../__generated__/resolvers-types";
import css from "./chat.module.css";
import { useMessagesQuery } from "./hooks/useMessagesQuery";
import { useSendMutation } from "./hooks/useSendMutation";
import { useNewMessageSubscription } from "./hooks/useNewMessageSubscription";
import { useUpdateMessageSubscription } from "./hooks/useUpdateMessageSubscription";

const Item: React.FC<Message> = ({ text, sender }) => {
  return (
    <div className={css.item}>
      <div
        className={cn(
          css.message,
          sender === MessageSender.Admin ? css.out : css.in
        )}
      >
        {text}
      </div>
    </div>
  );
};

const getItem: ItemContent<Message, unknown> = (_, data) => {
  return <Item {...data} />;
};

export const Chat: React.FC = () => {
  const [text, setText] = useState("");  

  const { messages, loading, error, handleLoadMore, pageInfo } = useMessagesQuery();
  const { sendMessage, sending } = useSendMutation();

  useNewMessageSubscription();
  useUpdateMessageSubscription();

  const handleSend = async () => {
    if (!text.trim()) return;
    await sendMessage({ variables: { text } });
    setText("");
  };
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div className={css.root}>
      <div className={css.container}>
        <Virtuoso className={css.list} data={messages} itemContent={getItem} />
      </div>
      {pageInfo?.hasNextPage && (
        <button onClick={handleLoadMore} className={css.loadMore}>
          Загрузить ещё
        </button>
      )}
      <div className={css.footer}>
        <input
          type="text"
          className={css.textInput}
          placeholder="Message text"
          value={text}
          onChange={e => setText(e.target.value)}
          disabled={sending}
        />
        <button 
          onClick={handleSend} 
          disabled={sending}
        >
          Send
        </button>
      </div>
    </div>
  );
};

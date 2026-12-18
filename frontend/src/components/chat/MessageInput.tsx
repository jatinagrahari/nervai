import { useForm } from "react-hook-form";
import type { SendMessageInput } from "../../types/message.types";

interface MessageInputProps {
  onSend: (content: string) => void;
  isSending: boolean;
}

export default function MessageInput({ onSend, isSending }: MessageInputProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<SendMessageInput>({ defaultValues: { content: "" } });

  const onSubmit = (data: SendMessageInput) => {
    onSend(data.content);
    reset();
  };

  return (
    // <div className="flex items-end gap-2 rounded-xl border border-white/8 bg-[#141416] p-1.5 transition-colors focus-within:border-white/20">
    <form
      className="flex items-end gap-2 rounded-xl border border-white/8 bg-[#141416] p-1.5 transition-colors focus-within:border-white/20"
      action=""
      onSubmit={handleSubmit(onSubmit)}
    >
      <textarea
        rows={1}
        {...register("content", { required: "message cannot be empty" })}
        aria-label="Message Nerv AI"
        placeholder="Message Nerv AI..."
        className="block max-h-35 min-w-0 flex-1 resize-none bg-transparent px-2.5 py-2.5 text-base leading-6 text-white placeholder-gray-500 outline-none md:text-sm md:leading-6"
      />
      <button
        type="submit"
        aria-label="Send message"
        disabled={isSending}
        className="mb-1 mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d97757] text-white transition-colors enabled:hover:bg-[#c96747] disabled:opacity-50"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
      {errors.content && <p>{errors.content.message}</p>}
    </form>
    // </div>
  );
}

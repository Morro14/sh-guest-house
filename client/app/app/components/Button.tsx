import Spinner from "./status/Spinner";

export default function Button({
  containerAttrs,
  spinner = <Spinner></Spinner>,
  content,
  state,
}: {
  containerAttrs: React.CSSProperties;
  spinner?: React.JSX.Element;
  content: string;
  state: "idle" | "submitting" | "loading";
}) {
  const containerAttrsDefault: React.CSSProperties = {
    height: "44px",
    color: "--var(--color-text-main)",
  };
  return (
    <button style={{ ...containerAttrsDefault, ...containerAttrs }}>
      {state === "idle" ? content : spinner}
    </button>
  );
}

import Spinner from "./status/Spinner";

export default function Button({
  containerAttrs,
  spinner = <Spinner></Spinner>,
  content,
  state,
  classes,
}: {
  containerAttrs: React.CSSProperties;
  spinner?: React.JSX.Element;
  content: string;
  state: "idle" | "submitting" | "loading";
  classes?: string;
}) {
  const containerAttrsDefault: React.CSSProperties = {
    height: "44px",
    color: "--var(--color-text-main)",
  };
  return (
    <button
      style={{ ...containerAttrsDefault, ...containerAttrs }}
      className={`${classes} `}
    >
      {state === "idle" ? content : spinner}
    </button>
  );
}

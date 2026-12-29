type BylineProps = {
  author?: string;
  publishedAt?: string;
  updatedAt?: string;
};

const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export default function Byline({ author, publishedAt, updatedAt }: BylineProps) {
  return (
    <p className="kicker">
      By {author ?? "Fangs Dev LLC"}
      {publishedAt && <> · <time dateTime={publishedAt}>{dateFormat.format(new Date(publishedAt))}</time></>}
      {updatedAt && updatedAt !== publishedAt && (
        <> · Updated <time dateTime={updatedAt}>{dateFormat.format(new Date(updatedAt))}</time></>
      )}
    </p>
  );
}

const platforms = ["x", "facebook", "instagram", "youtube"] as const;

export function SocialIcons({ menu = false }: { menu?: boolean }) {
  const order = menu
    ? platforms
    : [platforms[0], platforms[1], platforms[3], platforms[2]];
  return (
    <div className="flex shrink-0 gap-2 tablet:gap-3" aria-hidden="true">
      {order.map((platform) => (
        <span
          key={platform}
          className={`grid place-items-center rounded-full bg-white/10 ${menu ? "size-10 laptop:size-[50px]" : "size-8 laptop:size-10"}`}
        >
          <img
            src={`/enamel/${platform}.svg`}
            alt=""
            className={
              menu ? "size-5 laptop:size-6" : "size-[18px] laptop:size-5"
            }
          />
        </span>
      ))}
    </div>
  );
}

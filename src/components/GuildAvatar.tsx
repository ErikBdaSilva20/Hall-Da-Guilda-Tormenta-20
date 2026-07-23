import roundBrown from '@/assets/images/frames/round_brown.png'
import templarShield from '@/assets/images/icons/delapouite_templar-shield.svg'

interface GuildAvatarProps {
  avatarUrl?: string | null
  size?: number
}

/** Avatar circular com moldura de madeira (kenney-ui-pack-adventure, CC0); sem avatar definido, mostra um brasão de fallback. */
export function GuildAvatar({ avatarUrl, size = 96 }: GuildAvatarProps) {
  const innerSize = Math.round(size * 0.78)

  return (
    <div
      className="relative flex shrink-0 items-center justify-center"
      style={{ width: size, height: size, backgroundImage: `url(${roundBrown})`, backgroundSize: 'cover' }}
    >
      {avatarUrl ? (
        <img
          src={avatarUrl}
          alt=""
          className="rounded-full object-cover"
          style={{ width: innerSize, height: innerSize }}
        />
      ) : (
        <img
          src={templarShield}
          alt=""
          aria-hidden="true"
          className="opacity-60 sepia"
          style={{ width: innerSize * 0.55, height: innerSize * 0.55 }}
        />
      )}
    </div>
  )
}

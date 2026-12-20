import { useState } from 'react'
import { usePlayer } from '../../hooks/chesscom'

const PROFILE_IMAGE_URL = `${import.meta.env.BASE_URL}me.jpeg`

export function PlayerProfile() {
  const [imageFailed, setImageFailed] = useState(false)
  const { data, error, isError, isFetching, isPending, refetch } = usePlayer()

  return (
    <header className="dashboard-header">
      {isPending ? (
        <p className="state-message" role="status">
          Loading player profile…
        </p>
      ) : isError ? (
        <div className="error-message" role="alert">
          <p>{error.message}</p>
          <button type="button" onClick={() => void refetch()} disabled={isFetching}>
            {isFetching ? 'Retrying…' : 'Retry'}
          </button>
        </div>
      ) : (
        <div className="profile">
          {imageFailed ? (
            <div className="profile-avatar profile-placeholder" aria-hidden="true">
              {data.username.slice(0, 1).toUpperCase()}
            </div>
          ) : (
            <img
              className="profile-avatar"
              src={PROFILE_IMAGE_URL}
              alt={`${data.username} avatar`}
              onError={() => setImageFailed(true)}
            />
          )}
          <div>
            <h1 className="profile-name">{data.name ?? data.username}</h1>
            <p className="profile-username">@{data.username}</p>
          </div>
        </div>
      )}
      <p className="profile-intro">
        Chess player and coach. Explore my Chess.com ratings and games with
        game replays, or book a chess class with me online or around Trivandrum.
      </p>
    </header>
  )
}

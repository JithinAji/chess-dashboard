import { QueryClient } from '@tanstack/react-query'
import { ChessComApiError } from './services/chesscom'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (failureCount >= 1) {
          return false
        }

        // Do not retry client-side failures such as invalid usernames or unknown players.
        if (
          error instanceof ChessComApiError &&
          error.status !== undefined &&
          error.status < 500
        ) {
          return false
        }

        return true
      },
    },
  },
})

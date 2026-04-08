import useSWR, { mutate } from "swr";

import fetcher from "@/lib/fetcher";

const useCurrentUser = () => {
     const { data, error, isLoading, mutate: mutateCurrentUser } = useSWR("/api/current", fetcher);

     return {
          data,
          error,
          isLoading,
          mutate: mutateCurrentUser || mutate
     }
};

export default useCurrentUser;
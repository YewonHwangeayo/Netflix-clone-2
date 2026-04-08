import React, { useCallback, useMemo } from "react";
import axios from "axios";
import { AiOutlineCheck, AiOutlinePlus } from "react-icons/ai";

import useCurrentUser from "@/hooks/userCurrentUser";

interface FavoriteButtonProps {
  movieId: string;
}

const FavoriteButton: React.FC<FavoriteButtonProps> = ({ movieId }) => {
  const { data: currentUser, mutate } = useCurrentUser();

  const isFavorite = useMemo(() => {
    const list = currentUser?.favoriteIds || [];
    return list.includes(movieId);
  }, [currentUser, movieId]);

  const toggleFavorite = useCallback(async () => {
    try {
      if (isFavorite) {
        await axios.delete("/api/favorite", { data: { movieId } });
      } else {
        await axios.post("/api/favorite", { movieId });
      }

      await mutate();
    } catch (error) {
      console.log(error);
    }
  }, [isFavorite, movieId, mutate]);

  const Icon = isFavorite ? AiOutlineCheck : AiOutlinePlus;

  return (
    <div
      onClick={toggleFavorite}
      className="
        cursor-pointer
        group/item
        w-6 h-6
        lg:w-10 lg:h-10
        border-white
        border-2
        rounded-full
        flex
        justify-center
        items-center
        transition
        hover:border-neutral-300
      "
    >
      <Icon className="text-white" size={25} />
    </div>
  );
};

export default FavoriteButton;
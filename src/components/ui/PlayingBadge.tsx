import { AudioLines } from 'lucide-react';

const PlayingBadge = () => {
    return (
      <div className="border-accent text-accent flex h-fit w-fit items-center justify-center gap-2 rounded-xl border bg-yellow-800/40 px-2 py-1 backdrop-blur-2xl">
        <AudioLines className="h-4 w-4" />
        <p className="text-xs">Now Playing</p>
      </div>
    );
};

export default PlayingBadge;
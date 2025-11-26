
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { X, UserPlus } from "lucide-react";
import { Participant } from "@/pages/Index";

interface ParticipantsListProps {
  participants: Participant[];
  onAddParticipant: (name: string) => void;
  onRemoveParticipant: (id: string) => void;
}

const ParticipantsList = ({
  participants,
  onAddParticipant,
  onRemoveParticipant,
}: ParticipantsListProps) => {
  const [newParticipantName, setNewParticipantName] = useState("");

  const handleAddParticipant = () => {
    if (newParticipantName.trim()) {
      onAddParticipant(newParticipantName.trim());
      setNewParticipantName("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAddParticipant();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          placeholder="Add participant name"
          value={newParticipantName}
          onChange={(e) => setNewParticipantName(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <Button onClick={handleAddParticipant} size="sm">
          <UserPlus className="h-4 w-4" />
        </Button>
      </div>

      <div className="space-y-2">
        {participants.map((participant) => (
          <div
            key={participant.id}
            className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
          >
            <span className="font-medium">{participant.name}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onRemoveParticipant(participant.id)}
              className="text-red-500 hover:text-red-700"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      {participants.length === 0 && (
        <p className="text-sm text-gray-500 text-center py-4">
          No participants added yet
        </p>
      )}
    </div>
  );
};

export default ParticipantsList;

import { ParticipantCard } from '@entities/user';
import type { ProjectTagColor } from '@entities/project';
import type { UserPublic } from '@entities/user/types';
import styles from './ParticipantsList.module.css';

type ParticipantsListProps = {
  users: UserPublic[];
  skillColors?: ReadonlyMap<number, ProjectTagColor>;
};

export const ParticipantsList = ({
  users,
  skillColors,
}: ParticipantsListProps) => {
  return (
    <ul className={styles.list}>
      {users.map((user) => (
        <li key={user.id}>
          <ParticipantCard user={user} skillColors={skillColors} />
        </li>
      ))}
    </ul>
  );
};

import type {
  ProjectCardItem,
  ProjectCardMember,
  ProjectCardTag,
  ProjectDetail,
  ProjectMemberCard,
  ProjectRole,
  ProjectTagColor,
} from '@entities/project/types';

const toProjectMember = (
  role: ProjectRole,
  members: ProjectMemberCard[]
): ProjectCardMember => ({
  roleId: role.id,
  roleName: role.specialization_name ?? 'Роль без названия',
  participants: Array.from(
    new Map(
      members
        .filter((member) => member.project_role_id === role.id)
        .map((member) => [
          member.user_id,
          { id: member.user_id, name: member.username },
        ])
    ).values()
  ),
});

const toProjectTags = (
  roles: ProjectRole[],
  specializationColors?: ReadonlyMap<number, ProjectTagColor>
): ProjectCardTag[] => {
  const tags = roles
    .filter((role): role is ProjectRole & { specialization_name: string } =>
      Boolean(role.specialization_name)
    )
    .map((role) => ({
      id: role.specialization_id,
      color: specializationColors?.get(role.specialization_id) ?? 'neutral',
      label: role.specialization_name,
    }));

  return Array.from(new Map(tags.map((tag) => [tag.id, tag])).values());
};

export const toProjectCards = (
  projects: ProjectDetail[],
  specializationColors?: ReadonlyMap<number, ProjectTagColor>
): ProjectCardItem[] =>
  projects.map((project) => {
    const members = project.members ?? [];

    return {
      id: project.id,
      name: project.title,
      image: project.image ?? undefined,
      tags: toProjectTags(project.roles, specializationColors),
      members: project.roles.map((role) => toProjectMember(role, members)),
    };
  });

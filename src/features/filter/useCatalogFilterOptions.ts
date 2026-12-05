import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getProjectTagColor } from '@entities/project';
import { SkillService } from '@entities/skill/SkillService';
import type { Api } from '@shared/api/api.class';
import type { FilterOption } from './Filter';
import { useSpecializationColors } from './useSpecializationColors';

const toOptions = (
  items: Array<{ id: number; name: string }>
): FilterOption[] =>
  items
    .map((item) => ({ value: String(item.id), label: item.name }))
    .sort((left, right) => left.label.localeCompare(right.label, 'ru'));

export const useCatalogFilterOptions = (api: Api) => {
  const skillService = useMemo(() => new SkillService(api), [api]);

  const skillsQuery = useQuery({
    queryKey: ['skills'],
    queryFn: () => skillService.list({ ordering: 'name' }),
  });
  const {
    specializationColors,
    fields: fieldsData,
    specializations: specializationsData,
    isPending: areColorsPending,
    isError: areColorsError,
  } = useSpecializationColors(api);

  const specializationFieldIdById = useMemo(
    () =>
      new Map(
        (specializationsData ?? []).map((specialization) => [
          specialization.id,
          specialization.field_id,
        ])
      ),
    [specializationsData]
  );

  const skillColors = useMemo(() => {
    const fieldNames = new Map(
      (fieldsData ?? []).map((field) => [field.id, field.name])
    );

    return new Map(
      (skillsQuery.data ?? []).map((skill) => [
        skill.id,
        getProjectTagColor(fieldNames.get(skill.field_ids[0])),
      ])
    );
  }, [fieldsData, skillsQuery.data]);

  return {
    fieldOptions: toOptions(fieldsData ?? []),
    specializationOptions: toOptions(specializationsData ?? []),
    specializationColors,
    skillColors,
    specializationFieldIdById,
    skillOptions: toOptions(skillsQuery.data ?? []),
    isPending: areColorsPending || skillsQuery.isPending,
    isError: areColorsError || skillsQuery.isError,
  };
};

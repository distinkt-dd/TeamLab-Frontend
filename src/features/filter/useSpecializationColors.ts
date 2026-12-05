import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { FieldService } from '@entities/field/FieldService';
import { getProjectTagColor } from '@entities/project';
import { SpecializationService } from '@entities/specialization/SpecializationService';
import type { Api } from '@shared/api/api.class';

export const useSpecializationColors = (api: Api) => {
  const fieldService = useMemo(() => new FieldService(api), [api]);
  const specializationService = useMemo(
    () => new SpecializationService(api),
    [api]
  );

  const fieldsQuery = useQuery({
    queryKey: ['fields'],
    queryFn: () => fieldService.list(),
  });
  const specializationsQuery = useQuery({
    queryKey: ['specializations'],
    queryFn: () => specializationService.list(),
  });

  const specializationColors = useMemo(() => {
    const fieldNames = new Map(
      (fieldsQuery.data ?? []).map((field) => [field.id, field.name])
    );

    return new Map(
      (specializationsQuery.data ?? []).map((specialization) => [
        specialization.id,
        getProjectTagColor(fieldNames.get(specialization.field_id)),
      ])
    );
  }, [fieldsQuery.data, specializationsQuery.data]);

  const specializationColorsByName = useMemo(
    () =>
      new Map(
        (specializationsQuery.data ?? []).map((specialization) => [
          specialization.name,
          specializationColors.get(specialization.id) ?? 'neutral',
        ])
      ),
    [specializationsQuery.data, specializationColors]
  );

  return {
    specializationColors,
    specializationColorsByName,
    fields: fieldsQuery.data,
    specializations: specializationsQuery.data,
    isPending: fieldsQuery.isPending || specializationsQuery.isPending,
    isError: fieldsQuery.isError || specializationsQuery.isError,
  };
};

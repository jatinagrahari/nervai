import { INSTRUCTION_OPTIONS } from "../constants/options.js";
import { ApiError } from "./ApiError.js";

export const checkOptionsConflicts = (optionsIds: string[]): string | void => {
  if (optionsIds.length === 0) return;

  const seenGroups = new Set<string>();

  for (const id of optionsIds) {
    const option = INSTRUCTION_OPTIONS.find((option) => id === option.id);

    if (!option) throw new ApiError(400, `Invalid option id: ${id}`);

    if (seenGroups.has(option.group)) {
      throw new ApiError(
        400,
        `Only one option allowed from the: ${option.group} group`,
      );
    }

    for (const conflictId of option.conflictsWith) {
      if (optionsIds.includes(conflictId)) {
        throw new ApiError(
          400,
          `${option.id} cannot be used with  ${conflictId}`,
        );
      }
    }

    seenGroups.add(option.group);
  }
};

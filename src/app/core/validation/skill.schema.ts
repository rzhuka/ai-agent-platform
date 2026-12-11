import * as yup from 'yup';
import { SKILL_PRIORITIES } from '../types/skill.types';

export const skillSchema = yup.object({
  name: yup.string().trim().min(3).required(),
  instructions: yup.array().of(yup.string().required()).min(1).required(),
  priority: yup.string().oneOf([...SKILL_PRIORITIES]).required(),
  enabled: yup.boolean().required(),
});
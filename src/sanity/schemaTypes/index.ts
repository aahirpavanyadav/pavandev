import type { SchemaTypeDefinition } from "sanity";
import { achievementType } from "./achievement";
import { educationType } from "./education";
import { experienceType } from "./experience";
import { postType } from "./post";
import { profileType } from "./profile";
import { projectType } from "./project";
import { siteSettingsType } from "./siteSettings";
import { skillType } from "./skill";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    profileType,
    projectType,
    skillType,
    experienceType,
    educationType,
    achievementType,
    postType,
    siteSettingsType,
  ],
};

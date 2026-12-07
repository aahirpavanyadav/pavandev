import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteTitle",
      title: "Site Title",
      type: "string",
    }),
    defineField({
      name: "siteDescription",
      title: "Site Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "sections",
      title: "Sections Order & Visibility",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "key",
              title: "Section",
              type: "string",
              options: {
                list: [
                  { title: "Projects", value: "projects" },
                  { title: "Experience", value: "experience" },
                  { title: "Education", value: "education" },
                  { title: "Skills", value: "skills" },
                  { title: "Achievements", value: "achievements" },
                  { title: "Blog", value: "blog" },
                  { title: "Contact", value: "contact" },
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "label",
              title: "Navbar Label",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "visible",
              title: "Visible",
              type: "boolean",
              initialValue: true,
            }),
          ],
          preview: {
            select: {
              title: "label",
              subtitle: "key",
              visible: "visible",
            },
            prepare({ title, subtitle, visible }) {
              return {
                title: title || subtitle,
                subtitle: `${subtitle} (${visible === false ? "hidden" : "visible"})`,
              };
            },
          },
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Site Settings" };
    },
  },
});

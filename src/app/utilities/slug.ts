import { Field, FieldHookArgs } from "payload";

function formatSlug(value: string) {
    return value
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '')
        .toLowerCase()
}

function generateSlug(titleFieldToUse: string, duplicateCheck?: boolean) {
    return ({operation, originalDoc, value, data}: FieldHookArgs) => {
        if (operation == "create") {
            const titleField = data?.[titleFieldToUse] || originalDoc?.[titleFieldToUse] || data?.["title"];
            if (titleField && typeof titleField === "string") {
                return formatSlug(titleField);
            }
        }
        if (typeof value === "string") {
            return formatSlug(value);
        } else {
            return value;
        }
    }
}

export function SlugField(titleFieldToUse: string, duplicateCheck?: boolean): Field {
    return {
        name: "slug",
        type: "text",
        label: "Slug",
        index: true,
        required: true,
        hooks: {
            beforeValidate: [generateSlug(titleFieldToUse, duplicateCheck)]
        },
        admin: {
            position: "sidebar",
            readOnly: true

        },
        unique: true
    }
}
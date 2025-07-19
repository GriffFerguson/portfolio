import type { CollectionBeforeChangeHook, CollectionConfig } from "payload";

export const PortfolioItems: CollectionConfig = {
    slug: "portfolio-items",
    admin: {
        useAsTitle: "title"
    },
    fields: [
        {
            name: "title",
            label: "Item Title",
            type: "text",
            required: true
        }, {
            type: "radio",
            name: "category",
            label: "Item Category",
            required: true,
            options: [
                {
                    label: "Entertainment",
                    value: "entertainment"
                }, {
                    label: "Engineering & Development",
                    value: "engineering"
                }, {
                    label: "Business, Community, Outreach",
                    value: "business"
                }
            ]
        }, {
            type: "tabs",
            tabs: [
                // provide the item with a generic description
                {
                    label: "Item Description",
                    admin: {
                        description: "Description of the portfolio item (used in preview and as a tagline)"
                    },
                    fields: [
                        {
                            type: "text",
                            name: "description",
                        }
                    ]
                },
                // provide the item with a location/role
                {
                    label: "Location & Role",
                    admin: {
                        description: "Role and location of the showcased project/work"
                    },
                    fields: [
                        {
                            type: "text",
                            name: "location",
                            label: "Location"
                        },
                        {
                            type: "text",
                            name: "role",
                            label: "Role/Job Title"
                        }
                    ]
                },
                // add project dates
                {
                    label: "Dates",
                    admin: {
                        description: "Start and end dates of the projects"
                    },
                    fields: [
                        {
                            type: "row",
                            fields: [
                                {
                                    type: "date",
                                    name: "start_date",
                                    label: "Start Date",
                                    admin: { date: {
                                        pickerAppearance: "dayOnly",
                                        displayFormat: "MMMM d, yyyy"
                                    }}
                                }, {
                                    type: "date",
                                    name: "end_date",
                                    label: "End Date",
                                    admin: { date: {
                                        pickerAppearance: "dayOnly",
                                        displayFormat: "MMMM d, yyyy"
                                    }}
                                }
                            ]
                        }, {
                            type: "checkbox",
                            name: "reduced_date",
                            label: "Only display month & year",
                            defaultValue: true
                        }
                    ]
                }
            ],
            label: "Project Metadata"
        }, {
            type: "group",
            label: "Article Content",
            fields: [
                {
                    type: "richText",
                    name: "extrainfo",
                    label: "Extra Information",
                    admin: {
                        description: "Collaboraters, team members, other notes, etc."
                    }
                },
                {
                    type: "richText",
                    name: "article",
                    label: "Project Write-up",
                    admin: {
                        description: "Full, detailed write-up/article of the project"
                    }
                },
                {
                    type: "array",
                    name: "images",
                    label: "Attach images",
                    minRows: 1,
                    fields: [
                        {
                            type: "upload",
                            name: "media",
                            relationTo: "media",
                            required: true
                        }
                    ],
                    required: true
                }
            ]
        }, {
            type: "text",
            hidden: true,
            name: "slug",
        }
    ],
    hooks: {
        // beforeValidate: [beforeValidateHook]
    }
}
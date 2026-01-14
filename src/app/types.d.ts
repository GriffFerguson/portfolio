type PortfolioItem = {
    showName: string,
    location: string,
    role: string,
    dates: {
        start: string,
        end: string,
    },
    description?: string,
    extraInformation: string,
    images: string[],
    photographer: string,
    slug: string,
    type: "musical" | "play" | "concept" | "other"
}
export function formatDateFromDateString(dateString: string, reducedDate?: boolean) {
    let formatter = new Intl.DateTimeFormat("en-us", {
        year: "numeric",
        month: "long",
        day: reducedDate ? "numeric" : undefined
    })
    return formatter.format(new Date(dateString));
}
export function getCategory(categories, categoryId) {
  return categories.find((category) => category.id === categoryId);
}

export function getEventCardData(event, categories) {
  const category = getCategory(categories, event.categoryId);

  return {
    ...event,
    label: category?.label ?? 'Sans catégorie',
    icon: category?.icon ?? 'calendar',
    tone: category?.tone ?? 'blue',
  };
}

export function getPublishedEvents(events) {
  return events.filter((event) => event.status === 'published');
}

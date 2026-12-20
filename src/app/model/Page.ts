/**
 * Spring Data page as the backend serializes it (PagedModel):
 * {content: [...], page: {size, number, totalElements, totalPages}}.
 * The backend answers 204 with no body when a page is empty.
 */
export interface Page<T> {
  content: T[];
  page: {
    size: number;
    number: number;
    totalElements: number;
    totalPages: number;
  };
}

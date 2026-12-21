// Only accept metadata from a successful Mardo operation.
export function readingAction(result, { read = false, canOpen = false, linkOnly = false } = {}) {
  if (!result || result.isError || result.error || result.ok === false) return null;
  const { document_id: id, reading_url } = result;
  if (typeof id !== 'string' || !id.trim() || /[\uD800-\uDFFF]/u.test(id)) return null;
  const expected = 'https://mardoapp.com/library?document=' + encodeURIComponent(id);
  const url = reading_url === expected ? reading_url : expected;
  return { url, open: read === true && canOpen === true && !linkOnly };
}

// Pass only a selected list_documents record, never the JSON-RPC envelope.
export function listedReadingAction(record, options) {
  return readingAction({ ...record, document_id: record?.id }, options);
}

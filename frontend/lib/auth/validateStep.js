export async function validateStep(schema, values, setError) {
  const result = await schema.safeParseAsync(values);
  if (result.success) return true;

  result.error.issues.forEach((issue) => {
    const name = issue.path[0];
    if (name) setError(name, { type: 'manual', message: issue.message });
  });
  return false;
}

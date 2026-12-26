const report = require(process.argv[2]);

if (report.runtimeError) {
  console.error(`Lighthouse runtime error: ${report.runtimeError.message}`);
  process.exit(1);
}

const category = report.categories?.seo;
if (!category || category.score !== 1) {
  console.error(
    `Lighthouse SEO score must be 100; got ${category?.score == null ? "unavailable" : category.score * 100}.`,
  );
  process.exit(1);
}

const errors = Object.entries(report.audits ?? {}).filter(([, audit]) => audit.errorMessage);
if (errors.length) {
  for (const [id, audit] of errors) console.error(`${id}: ${audit.errorMessage}`);
  process.exit(1);
}

console.log("Lighthouse SEO score: 100");

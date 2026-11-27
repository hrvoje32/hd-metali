# Database plan

No schema or remote resource is created in Task 00. The anticipated domains are:

- catalogue: categories, products, variants, specifications, media and documents;
- commerce-ready: sale units, price policies and availability states—not an assumed universal price;
- enquiries: quotation basket, contact request, consent evidence and status;
- editorial: pages, SEO metadata and revision/audit information;
- identity: Supabase Auth users and application roles.

Every table will have RLS enabled before application use. Public read policies will be narrowly scoped to explicitly published catalogue/editorial rows. Customer enquiries will be insert-only through a validated server-side boundary; they will never be listable anonymously. Admin mutations require an authenticated role and audit fields. Storage buckets must use private-by-default policies with signed URLs for restricted documents.

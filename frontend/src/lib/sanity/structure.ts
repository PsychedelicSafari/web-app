import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Site")
        .child(
          S.list()
            .title("Site")
            .items([
              S.listItem()
                .title("Navigation (Top Bar)")
                .child(
                  S.document()
                    .title("Navigation")
                    .schemaType("navSection")
                    .documentId("navSection-singleton"),
                ),
              S.listItem()
                .title("Footer")
                .child(
                  S.document()
                    .title("Footer")
                    .schemaType("footerSection")
                    .documentId("footerSection-singleton"),
                ),
              S.listItem()
                .title("Announcement Ticker (Top Strip)")
                .child(
                  S.document()
                    .title("Announcement Ticker")
                    .schemaType("announcementTicker")
                    .documentId("announcementTicker-singleton"),
                ),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title("Home Page")
        .child(
          S.list()
            .title("Home Page")
            .items([
              S.listItem()
                .title("1. Hero")
                .child(
                  S.document()
                    .title("Hero")
                    .schemaType("heroSection")
                    .documentId("heroSection-singleton"),
                ),
              S.listItem()
                .title("2. Tours (Section Header)")
                .child(
                  S.document()
                    .title("Tours — Section Header")
                    .schemaType("tourIndex")
                    .documentId("tourIndex-singleton"),
                ),
              S.listItem()
                .title("2. Tours (Cards)")
                .child(S.documentTypeList("tourCard").title("Tour Cards")),
              S.listItem()
                .title("3. Experience Pillars")
                .child(
                  S.document()
                    .title("Experience Pillars")
                    .schemaType("experiencePillarsSection")
                    .documentId("experiencePillarsSection-singleton"),
                ),
              S.listItem()
                .title("4. Territory")
                .child(
                  S.document()
                    .title("Territory")
                    .schemaType("territorySection")
                    .documentId("territorySection-singleton"),
                ),
              S.listItem()
                .title("5. Testimonials (Section Header)")
                .child(
                  S.document()
                    .title("Testimonials — Section Header")
                    .schemaType("testimonialSection")
                    .documentId("testimonialSection-singleton"),
                ),
              S.listItem()
                .title("5. Testimonials (Quotes)")
                .child(S.documentTypeList("testimonial").title("Testimonial Quotes")),
              S.listItem()
                .title("6. Corporate CTA")
                .child(
                  S.document()
                    .title("Corporate CTA")
                    .schemaType("corporateCtaSection")
                    .documentId("corporateCtaSection-singleton"),
                ),
              S.listItem()
                .title("7. Contact")
                .child(
                  S.document()
                    .title("Contact Section")
                    .schemaType("contactSection")
                    .documentId("contactSection-singleton"),
                ),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title("About Page")
        .child(
          S.list()
            .title("About Page")
            .items([
              S.listItem()
                .title("About Page (/about)")
                .child(
                  S.document()
                    .title("About Page")
                    .schemaType("aboutPage")
                    .documentId("aboutPage-singleton"),
                ),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title("The Circuit")
        .child(
          S.list()
            .title("The Circuit")
            .items([
              S.listItem()
                .title("Index Page (/the-circuit)")
                .child(
                  S.document()
                    .title("The Circuit — Index Page")
                    .schemaType("circuitPage")
                    .documentId("circuitPage-singleton"),
                ),
              S.listItem()
                .title("Event Detail Chrome (shared labels)")
                .child(
                  S.document()
                    .title("The Circuit — Event Detail Chrome")
                    .schemaType("circuitEventPage")
                    .documentId("circuitEventPage-singleton"),
                ),
              S.listItem()
                .title("All Events")
                .child(S.documentTypeList("circuitEvent").title("Circuit Events")),
            ]),
        ),
      S.divider(),
      S.listItem()
        .title("Field Notes")
        .child(
          S.list()
            .title("Field Notes")
            .items([
              S.listItem()
                .title("Index Page (/field-notes)")
                .child(
                  S.document()
                    .title("Field Notes — Index Page")
                    .schemaType("fieldNotesPage")
                    .documentId("fieldNotesPage-singleton"),
                ),
              S.listItem()
                .title("Post Detail Chrome (shared labels)")
                .child(
                  S.document()
                    .title("Field Notes — Post Detail Chrome")
                    .schemaType("fieldNotePostPage")
                    .documentId("fieldNotePostPage-singleton"),
                ),
              S.listItem()
                .title("All Posts")
                .child(S.documentTypeList("fieldNote").title("Field Note Posts")),
            ]),
        ),
    ]);

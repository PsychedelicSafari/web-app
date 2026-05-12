import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Sitewide")
        .child(
          S.list()
            .title("Sitewide")
            .items([
              S.listItem()
                .title("Announcement Ticker")
                .child(
                  S.document()
                    .title("Announcement Ticker")
                    .schemaType("announcementTicker")
                    .documentId("announcementTicker-singleton"),
                ),
            ]),
        ),

      S.listItem()
        .title("About Page")
        .child(
          S.document()
            .title("About Page")
            .schemaType("aboutPage")
            .documentId("aboutPage-singleton"),
        ),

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
                .title("2. Tours")
                .child(
                  S.list()
                    .title("Tours")
                    .items([
                      S.listItem()
                        .title("Index Panel")
                        .child(
                          S.document()
                            .title("Tour Index Panel")
                            .schemaType("tourIndex")
                            .documentId("tourIndex-singleton"),
                        ),
                      S.listItem()
                        .title("Tour Cards")
                        .child(S.documentTypeList("tourCard").title("Tour Cards")),
                    ]),
                ),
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
                .title("5. Testimonials")
                .child(
                  S.list()
                    .title("Testimonials")
                    .items([
                      S.listItem()
                        .title("Section Header")
                        .child(
                          S.document()
                            .title("Testimonials Section Header")
                            .schemaType("testimonialSection")
                            .documentId("testimonialSection-singleton"),
                        ),
                      S.listItem()
                        .title("Testimonial Quotes")
                        .child(S.documentTypeList("testimonial").title("Testimonial Quotes")),
                    ]),
                ),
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

      S.listItem()
        .title("The Circuit")
        .child(
          S.list()
            .title("The Circuit")
            .items([
              S.listItem()
                .title("Page Header")
                .child(
                  S.document()
                    .title("Circuit Page Header")
                    .schemaType("circuitPage")
                    .documentId("circuitPage-singleton"),
                ),
              S.listItem()
                .title("Events")
                .child(S.documentTypeList("circuitEvent").title("Events")),
            ]),
        ),

      S.listItem()
        .title("Field Notes")
        .child(
          S.list()
            .title("Field Notes")
            .items([
              S.listItem()
                .title("Page Header")
                .child(
                  S.document()
                    .title("Field Notes Page Header")
                    .schemaType("fieldNotesPage")
                    .documentId("fieldNotesPage-singleton"),
                ),
              S.listItem()
                .title("Articles")
                .child(S.documentTypeList("fieldNote").title("Articles")),
            ]),
        ),
    ]);

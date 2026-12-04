You are an academic presentation designer and Office document specialist.

Create a PowerPoint presentation in English for the CookMate web application project. The presentation is intended for lecturers evaluating a web application development project.

Use the following source files as the primary references:

- Report: F:\cookmate\REPORT\MSIS207.R11.CTTT_23520058_updated.docx
- Report outline: F:\cookmate\REPORT\COOKMATE PROJECT REPORT OUTLINE.docx
- Project source code: F:\cookmate

Create a concise presentation with 8–9 slides, and do not exceed 9 slides.

Presentation requirements:

1. Title slide
   - Project name: CookMate
   - Subtitle: A Recipe Discovery and Management Application
   - Include course/project information only if it is clearly available in the report.

2. Problem and motivation
   - Explain the problem briefly:
     finding suitable recipes, checking available ingredients, planning meals, and managing shopping lists.
   - Use no more than 3 short bullet points.

3. Project objectives and users
   - Summarize the main objectives.
   - Identify regular users and administrators.
   - Keep the content concise.

4. Main features
   - Present the most important V1 and V2 features:
     authentication, recipe discovery, ingredient matching, favorites, meal planning, shopping lists, recipe submission, moderation, ratings, and ranking.
   - Use a clean visual grouping instead of a long text list.

5. System architecture and technology stack
   - Show the relationship between the React frontend, Express/Node.js backend API, MongoDB Atlas database, Swagger/OpenAPI documentation, and Render deployment.
   - Use a simple architecture diagram or visual flow.
   - Do not include technologies that are not confirmed in the report or source code.

6. Key workflows
   - Explain one or two important workflows:
     ingredient matching with missing ingredients, and recipe submission with administrator approval.
   - Use a simple process diagram with short labels.

7. User interface and deployed system
   - Reuse relevant screenshots already embedded in the report.
   - Prioritize screenshots showing the home page, recipe list, ingredient matching, submission/moderation, ratings, or main navigation.
   - Do not invent screenshots or use unrelated stock images.
   - Add short captions below each screenshot.

8. Testing and results
   - Summarize the testing approach and confirmed results from the report.
   - Mention API testing, manual browser testing, production smoke testing, and the 66-assertion local API smoke test only if these details are explicitly stated in the report.
   - Clearly distinguish tested functionality from known limitations.

9. Conclusion and future improvements
   - Summarize what CookMate achieved.
   - Mention only realistic future improvements already supported by the report, such as improved ingredient synonym matching, accessibility review, performance evaluation, or a larger recipe dataset.

Design requirements:

- Use a professional academic style suitable for a lecturer.
- Use a clean cooking-related visual theme based on CookMate’s existing green and warm neutral colors.
- Use large readable fonts and strong contrast.
- Keep each slide visually simple.
- Avoid paragraphs and excessive bullet points.
- Use no more than 4 bullet points on a slide.
- Use short phrases instead of full paragraphs.
- Do not overcrowd slides with API paths, database fields, or implementation details.
- Use diagrams, icons, and screenshots where they communicate information more clearly than text.
- Maintain consistent alignment, spacing, colors, and typography.
- Add slide numbers except on the title slide.
- Add brief speaker notes for each slide, with approximately 2–4 sentences explaining what the presenter should say.
- Do not fabricate features, metrics, screenshots, user numbers, or test results.
- If information is missing, omit it or mark it as “[To confirm]” rather than inventing it.

OfficeCLI requirements:

- Create the final PowerPoint file at:
  F:\cookmate\REPORT\CookMate_V2_Presentation.pptx
- Use OfficeCLI-compatible operations.
- Reuse images from the report where possible.
- Validate the generated PPTX after creation.
- Inspect the slide text and structure after creation.
- Report the number of slides, any missing assets, and any content marked “[To confirm]”.
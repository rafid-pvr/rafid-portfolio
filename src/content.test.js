import content from './content';

test('content is complete', () => {
  expect(content.skills.length).toBe(7);
  content.projects.filter((p) => p.live).forEach((p) => expect(p.live).toMatch(/^https:\/\//));
  expect(content.contact.resume).toMatch(/\.pdf$/);
  expect(content.contact.resume.startsWith('/rafid-portfolio/') || content.contact.resume.startsWith('/')).toBe(true);
});

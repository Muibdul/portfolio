// Edit this file to change your links and projects. Nothing else needs to change.
export const links = {
  linkedin: 'https://www.linkedin.com/in/soultecj',
  github: 'https://github.com/Muibdul',
  fiverr: 'https://www.fiverr.com/soul_devs',
  whatsapp: 'https://wa.me/2348034559041'
}

// kind: 'Client project' = real client work. 'Concept' = my own design exercise, labelled honestly.
export const projects = [
  {
    id: 'restaurant', kind: 'Client project', title: 'Restaurant reservations and staff pages',
    summary: 'Online seat booking for guests and shift pages for the team.',
    role: 'UI/UX design and PHP development', stack: ['PHP', 'JavaScript', 'SQL'],
    problem: ['Guests could not reserve a seat online.', 'The menu was outdated or missing.', 'Opening hours and holiday changes were not clear.', 'Staff shifts and duties were hard to follow.'],
    approach: ['Learned how the restaurant runs each day.', 'Shortened the booking flow to date, time, party size, confirm.', 'Designed clear, phone-friendly forms with plain button wording.', 'Built the seat reservation pages and the staff pages for shifts and duties.'],
    outcome: 'Guests can now reserve a seat online without calling the restaurant. The team has staff pages showing shifts and duties in one place.',
  },
  {
    id: 'school', kind: 'Redesign', title: 'School portal redesign',
    summary: 'A calmer, mobile-first rebuild of my PHP school portal.',
    role: 'UX research, UI design, front-end', stack: ['PHP', 'React', 'Figma'],
    problem: ['Results, fees and notices were buried in menus.', 'Students and parents mostly use phones, but pages were built for desktop.', 'Every role saw the same crowded dashboard.'],
    approach: ['Split the home screen by role: student, parent, teacher.', 'Put results and fee status first, with clear paid and unpaid states.', 'Used large tap targets and one task per screen on mobile.'],
    outcome: 'Concept project: a design exercise on a portal I built. It has not been used by a school yet, and the redesign is a work in progress.',
  },
  {
    id: 'checkout', kind: 'Concept', title: 'Paystack checkout flow',
    summary: 'A payment experience that explains every step, including failures.',
    role: 'Product design, React and Node.js prototype', stack: ['React', 'Node.js', 'Paystack'],
    problem: ['Many Nigerian shoppers fear paying online because failed or pending payments are unclear.', 'Card, bank transfer and USSD each need different guidance.'],
    approach: ['Showed all payment options up front with plain explanations.', 'Designed honest pending, failed and success screens that say what to do next.', 'Ended with a clear receipt and a way to contact support.'],
    outcome: 'Concept project: a prototype to show payment UX thinking. It is not a live product.',
  },
  {
    id: 'admin', kind: 'Concept', title: 'Menu and hours manager',
    summary: 'One screen for a restaurant owner to keep the menu and hours current.',
    role: 'UX design and React prototype', stack: ['React', 'Node.js', 'MongoDB'],
    problem: ['Menus go out of date because updating them is slow.', 'Holiday opening hours are easy to forget.'],
    approach: ['Put menu edits, weekly hours and holiday closures on one page.', 'Added a live preview so owners see what guests will see.', 'Used save confirmations that name exactly what changed.'],
    outcome: 'Concept project: a design exercise that extends the restaurant work. It has not been delivered to a client.',
  },
]

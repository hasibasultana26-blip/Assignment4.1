const jobs = [
  {
    id: 1,
    company: 'Mobile First Corp',
    role: 'React Native Developer',
    location: 'Remote • Full-time • $130,000 - $175,000',
    desc: 'Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.'
  },
  {
    id: 2,
    company: 'WebFlow Agency',
    role: 'Web Designer & Developer',
    location: 'Los Angeles, CA • Part-time • $80,000 - $120,000',
    desc: 'Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.'
  },
  {
    id: 3,
    company: 'DataViz Solutions',
    role: 'Data Visualization Specialist',
    location: 'Boston, MA • Full-time • $125,000 - $165,000',
    desc: 'Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking.'
  },
  {
    id: 4,
    company: 'CloudFirst Inc',
    role: 'Backend Developer',
    location: 'Seattle, WA • Full-time • $140,000 - $190,000',
    desc: 'Design and build scalable backend systems and APIs. Strong knowledge of Node.js and cloud infrastructure required.'
  },
  {
    id: 5,
    company: 'Innovation Labs',
    role: 'UI/UX Engineer',
    location: 'Austin, TX • Full-time • $110,000 - $150,000',
    desc: 'Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.'
  },
  {
    id: 6,
    company: 'MegaCorp Solutions',
    role: 'JavaScript Developer',
    location: 'New York, NY • Full-time • $130,000 - $170,000',
    desc: 'Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.'
  },
  {
    id: 7,
    company: 'StartupXYZ',
    role: 'Full Stack Engineer',
    location: 'Remote • Full-time • $120,000 - $160,000',
    desc: 'Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.'
  },
  {
    id: 8,
    company: 'TechCorp Industries',
    role: 'Senior Frontend Developer',
    location: 'San Francisco, CA • Full-time • $130,000 - $175,000',
    desc: 'We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.'
  }
];

const jobStatus = {}; 
jobs.forEach(job => jobStatus[job.id] = null);

const countInterviewEl = document.getElementById('count-interview');
const countRejectedEl  = document.getElementById('count-rejected');
const countTotalEl     = document.getElementById('count-total');
const jobsCountEl      = document.getElementById('jobs-count');

function updateCounts() {
  let interviewCount = 0;
  let rejectedCount  = 0;
  jobs.forEach(job => {
    if (jobStatus[job.id] === 'interview') interviewCount++;
    if (jobStatus[job.id] === 'rejected')  rejectedCount++;
  });
  countInterviewEl.innerText = interviewCount;
  countRejectedEl.innerText  = rejectedCount;
  countTotalEl.innerText     = jobs.length;
}
function buildCard(job) {
  const status = jobStatus[job.id];

  const card = document.createElement('div');
  card.className = 'card';
  card.id = 'job-card-' + job.id;

  card.innerHTML = `
    <div class="card-body">
      <h2 class="heading-text">
        ${job.company}
        ${status ? `<span class="status-badge ${status}">${status.charAt(0).toUpperCase() + status.slice(1)}</span>` : ''}
      </h2>
      <p class="text">${job.role}</p>
      <p class="text">${job.location}</p>
      <p class="text" style="margin-top:8px;">${job.desc}</p>
      <div class="main-btn">
        <button id="job-${job.id}-btn-1" class="btn-interview ${status === 'interview' ? 'selected' : ''}">Interview</button>
        <button id="job-${job.id}-btn-2" class="btn-rejected ${status === 'rejected' ? 'selected' : ''}">Rejected</button>
      </div>
    </div>
  `;

  card.querySelector('#job-' + job.id + '-btn-1').addEventListener('click', function () {
    handleStatusClick(job.id, 'interview');
  });
  card.querySelector('#job-' + job.id + '-btn-2').addEventListener('click', function () {
    handleStatusClick(job.id, 'rejected');
  });

  return card;
}

function handleStatusClick(jobId, newStatus) {
  if (jobStatus[jobId] === newStatus) {
    jobStatus[jobId] = null;
  } else {
    jobStatus[jobId] = newStatus;
  }

  renderAllCards();
  renderInterviewCards();
  renderRejectedCards();
  updateCounts();
}

function renderAllCards() {
  const container = document.getElementById('main-container');
  container.innerHTML = '';
  jobs.forEach(job => container.appendChild(buildCard(job)));
}

function renderInterviewCards() {
  const container  = document.getElementById('interview-cards');
  const emptyState = document.getElementById('empty-interview');
  container.innerHTML = '';

  const interviewJobs = jobs.filter(job => jobStatus[job.id] === 'interview');

  if (interviewJobs.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    interviewJobs.forEach(job => container.appendChild(buildCard(job)));
  }
}

function renderRejectedCards() {
  const container  = document.getElementById('rejected-cards');
  const emptyState = document.getElementById('empty-rejected');
  container.innerHTML = '';

  const rejectedJobs = jobs.filter(job => jobStatus[job.id] === 'rejected');

  if (rejectedJobs.length === 0) {
    emptyState.style.display = 'block';
  } else {
    emptyState.style.display = 'none';
    rejectedJobs.forEach(job => container.appendChild(buildCard(job)));
  }
}

const tabs   = document.querySelectorAll('.tab-btn-custom');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    tabs.forEach(t => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');

    const targetTab = tab.getAttribute('data-tab');
    document.getElementById('panel-' + targetTab).classList.add('active');

    if (targetTab === 'all') {
      jobsCountEl.innerText = jobs.length + ' jobs';
    } else if (targetTab === 'interview') {
      const n = jobs.filter(j => jobStatus[j.id] === 'interview').length;
      jobsCountEl.innerText = n + ' jobs';
    } else if (targetTab === 'rejected') {
      const n = jobs.filter(j => jobStatus[j.id] === 'rejected').length;
      jobsCountEl.innerText = n + ' jobs';
    }
  });
});

renderAllCards();
renderInterviewCards();
renderRejectedCards();
updateCounts();
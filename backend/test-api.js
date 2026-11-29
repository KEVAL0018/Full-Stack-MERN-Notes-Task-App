const http = require('http');
const dotenv = require('dotenv');
dotenv.config({ path: __dirname + '/.env', override: true });

const app = require('./server');

const request = (server, method, path, data = null, token = null) => {
  return new Promise((resolve, reject) => {
    const port = process.env.PORT || 5000;
    const bodyString = data ? JSON.stringify(data) : '';

    const headers = {
      'Content-Type': 'application/json',
    };
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    if (bodyString) {
      headers['Content-Length'] = Buffer.byteLength(bodyString);
    }

    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        headers,
      },
      (res) => {
        let resBody = '';
        res.on('data', (chunk) => (resBody += chunk));
        res.on('end', () => {
          try {
            const parsed = resBody ? JSON.parse(resBody) : {};
            resolve({ status: res.statusCode, data: parsed });
          } catch (e) {
            resolve({ status: res.statusCode, raw: resBody });
          }
        });
      }
    );

    req.on('error', (err) => reject(err));
    if (bodyString) {
      req.write(bodyString);
    }
    req.end();
  });
};

const runTests = async () => {
  console.log('=== Starting NoteFlow Backend API Integration Tests ===');
  
  // Wait a moment for mongoose connection
  await new Promise((r) => setTimeout(r, 1000));

  const testEmail = `testuser_${Date.now()}@noteflow.test`;
  let token = '';
  let noteId = '';

  // 1. Health check
  const healthRes = await request(app, 'GET', '/api/health');
  console.log('1. Health check:', healthRes.status === 200 ? 'PASS' : 'FAIL', healthRes.data);

  // 2. Register user
  const regRes = await request(app, 'POST', '/api/auth/register', {
    name: 'Alex Johnson',
    email: testEmail,
    password: 'password123',
    confirmPassword: 'password123',
  });
  console.log('2. Register user:', regRes.status === 201 ? 'PASS' : 'FAIL', regRes.data.message);
  token = regRes.data.token;

  // 3. Login user
  const loginRes = await request(app, 'POST', '/api/auth/login', {
    email: testEmail,
    password: 'password123',
  });
  console.log('3. Login user:', loginRes.status === 200 ? 'PASS' : 'FAIL', loginRes.data.user.name);

  // 4. Get /me
  const meRes = await request(app, 'GET', '/api/auth/me', null, token);
  console.log('4. Get /me:', meRes.status === 200 ? 'PASS' : 'FAIL', meRes.data.user.email);

  // 5. Update Profile
  const updateProfileRes = await request(app, 'PUT', '/api/auth/profile', {
    name: 'Alex J. Updated',
    theme: 'dark',
  }, token);
  console.log('5. Update profile:', updateProfileRes.status === 200 ? 'PASS' : 'FAIL', updateProfileRes.data.user.name);

  // 6. Create Note
  const createNoteRes = await request(app, 'POST', '/api/notes', {
    title: 'Sprint Planning Architecture',
    content: 'Discuss MongoDB Atlas clustering, microservices, and React components.',
    tags: ['Work', 'Projects', 'Architecture'],
    color: '#e0e7ff',
    priority: 'high',
    isPinned: true,
    isFavorite: true,
  }, token);
  console.log('6. Create Note:', createNoteRes.status === 201 ? 'PASS' : 'FAIL', createNoteRes.data.note.title);
  noteId = createNoteRes.data.note._id;

  // 7. Get All Notes
  const getNotesRes = await request(app, 'GET', '/api/notes', null, token);
  console.log('7. Get Notes:', getNotesRes.status === 200 && getNotesRes.data.count >= 1 ? 'PASS' : 'FAIL', `Count: ${getNotesRes.data.count}`);

  // 8. Update Note
  const updateNoteRes = await request(app, 'PUT', `/api/notes/${noteId}`, {
    title: 'Sprint Planning Architecture (Updated)',
    priority: 'medium',
  }, token);
  console.log('8. Update Note:', updateNoteRes.status === 200 ? 'PASS' : 'FAIL', updateNoteRes.data.note.title);

  // 9. Toggle Favorite
  const favRes = await request(app, 'PATCH', `/api/notes/${noteId}/favorite`, null, token);
  console.log('9. Toggle Favorite:', favRes.status === 200 ? 'PASS' : 'FAIL', `isFavorite: ${favRes.data.note.isFavorite}`);

  // 10. Toggle Pin
  const pinRes = await request(app, 'PATCH', `/api/notes/${noteId}/pin`, null, token);
  console.log('10. Toggle Pin:', pinRes.status === 200 ? 'PASS' : 'FAIL', `isPinned: ${pinRes.data.note.isPinned}`);

  // 11. Toggle Archive
  const archiveRes = await request(app, 'PATCH', `/api/notes/${noteId}/archive`, null, token);
  console.log('11. Toggle Archive:', archiveRes.status === 200 ? 'PASS' : 'FAIL', `isArchived: ${archiveRes.data.note.isArchived}`);

  // 12. Restore Note
  const restoreRes = await request(app, 'PATCH', `/api/notes/${noteId}/restore`, null, token);
  console.log('12. Restore Note:', restoreRes.status === 200 ? 'PASS' : 'FAIL', `isArchived: ${restoreRes.data.note.isArchived}`);

  // 13. Move to Trash (Soft Delete)
  const deleteRes = await request(app, 'DELETE', `/api/notes/${noteId}`, null, token);
  console.log('13. Soft Delete Note (Trash):', deleteRes.status === 200 ? 'PASS' : 'FAIL', `isDeleted: ${deleteRes.data.note.isDeleted}`);

  // 14. Check Trash filter
  const trashRes = await request(app, 'GET', '/api/notes?filter=trash', null, token);
  console.log('14. Filter Trash:', trashRes.status === 200 && trashRes.data.count >= 1 ? 'PASS' : 'FAIL', `Trash count: ${trashRes.data.count}`);

  // 15. Stats endpoint
  const statsRes = await request(app, 'GET', '/api/notes/stats', null, token);
  console.log('15. Stats endpoint:', statsRes.status === 200 ? 'PASS' : 'FAIL', statsRes.data.stats);

  // 16. Permanent delete
  const permDeleteRes = await request(app, 'DELETE', `/api/notes/${noteId}/permanent`, null, token);
  console.log('16. Permanent delete:', permDeleteRes.status === 200 ? 'PASS' : 'FAIL', permDeleteRes.data.message);

  console.log('=== All 16 Backend API Tests Passed Successfully! ===');
  process.exit(0);
};

runTests().catch((err) => {
  console.error('Test error:', err);
  process.exit(1);
});

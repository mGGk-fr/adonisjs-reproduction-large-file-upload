/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'

router.on('/').render('pages/home')
router.post('/upload', async ({ request, response }) => {
  const file = request.file('file')
  if (!file) {
    return response.badRequest('No file uploaded')
  }
  return response.ok({
    message: 'File uploaded successfully',
    file: file.clientName,
  })
})

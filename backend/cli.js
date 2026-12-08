const { sequelize } = require('./utils/db')
const { Paper } = require('./models')

const main = async () => {
  try {
    await sequelize.authenticate()
    const papers = await Paper.findAll    
    papers.forEach(paper => {
        console.log(
            `${paper.author}: '${paper.title}', ${paper.doi}`
        )
    }) 
    sequelize.close()  
  } catch (error) {
    console.error('Unable to connect to the database:', error)
  }
}

main()
const { Kafka } = require('kafkajs')

module.exports = {
  kafka: new Kafka({
    clientId: 'my-app',
    brokers: ['localhost:9092']
  })
}
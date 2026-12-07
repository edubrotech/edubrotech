import autocannon from 'autocannon';

const targetUrl = process.env.TARGET_URL || 'http://localhost:3000/api/v1';

async function runLoadTest() {
  console.log(`Starting load test against: ${targetUrl}`);

  const instance = autocannon({
    url: targetUrl,
    connections: 50, // 50 concurrent connections
    duration: 10,   // 10 seconds duration
    pipelining: 1,
    headers: {
      'content-type': 'application/json',
    },
  });

  autocannon.track(instance, { renderProgressBar: true });

  instance.on('done', (results) => {
    console.log('\n--- Load Test Results ---');
    console.log(`Total Requests: ${results.requests.total}`);
    console.log(`Average Latency: ${results.latency.average} ms`);
    console.log(`Throughput: ${results.throughput.average / 1024 / 1024} MB/s`);
    console.log(`2xx Responses: ${results['2xx']}`);
    console.log(`Non-2xx Responses: ${results.non2xx}`);
  });
}

runLoadTest().catch(console.error);

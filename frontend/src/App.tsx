import { useEffect, useState } from 'react'

interface HealthData {
	backend_connected: boolean
	backend_message: string
	db_connected: boolean
	db_info: string
}

function App() {
	const [data, setData] = useState<HealthData | null>(null)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		fetch('http://localhost:8000/api/health/')
			.then(res => {
				if (!res.ok) throw new Error('Błąd połączenia z backendem')
				return res.json()
			})
			.then(json => setData(json))
			.catch(err => setError(err.message))
	}, [])

	return (
		<div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
			<h1>Test środowiska</h1>
			{error && (
				<div style={{ background: '#f5e8e8', padding: '1rem', borderRadius: '8px' }}>
					<p>
						<strong>Błąd:</strong> {error}
					</p>
				</div>
			)}
			{!data && !error && <p>Łączenie z backendem...</p>}
			{data && (
				<>
					<div style={{ background: '#e8f5e9', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
						<p>
							<strong>Status backendu:</strong> Połączono
						</p>
						<p>
							<strong>Backend:</strong> {data.backend_message}
						</p>
					</div>
					<div
						style={{
							background: data.db_connected ? '#e8f5e9' : '#f5e8e8',
							padding: '1rem',
							borderRadius: '8px',
						}}>
						<p>
							<strong>Status bazy danych:</strong> {data.db_connected ? 'Połączono' : 'Błąd połączenia'}
						</p>
						<p>
							<strong>Baza danych:</strong> {data.db_info}
						</p>
					</div>
				</>
			)}
		</div>
	)
}

export default App

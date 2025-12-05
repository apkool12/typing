// quotes.txt 파일을 파싱하여 문장 배열로 반환
export async function parseQuotes() {
  try {
    const response = await fetch('/quotes.txt');
    const text = await response.text();
    
    const lines = text.split('\n');
    const quotes = [];
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      // 빈 줄이 아니고, 숫자만 있는 줄이 아니면 문장으로 간주
      if (line && line.length > 0) {
        // 번호 패턴 체크 (숫자만, 또는 숫자+닫는 괄호)
        const isNumberOnly = /^\d+\)?$/.test(line);
        
        if (!isNumberOnly) {
          quotes.push(line);
        }
      }
    }
    
    return quotes.filter(quote => quote.length > 0);
  } catch (error) {
    console.error('quotes.txt 파일을 불러오는 중 오류 발생:', error);
    // 기본 문장들 반환
    return [
      '1등 내가 찜 공했어',
      '20대에는 의지, 30대에는 기지, 40대에는 판단이 지배.',
      'A sound mind in a sound body',
      'Easy come, Easy go',
      '가난해도 만족하는 자는 부자이다.'
    ];
  }
}


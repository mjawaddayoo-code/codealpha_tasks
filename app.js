 document.getElementById('d').addEventListener('input', function() {
    if (this.value.length >= 2) document.getElementById('m').focus();
  });
  document.getElementById('m').addEventListener('input', function() {
    if (this.value.length >= 2) document.getElementById('y').focus();
  });
 
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') calculate();
  });
 
  function clearErrors() {
    document.getElementById('errMsg').textContent = '';
    ['d','m','y'].forEach(function(id) {
      document.getElementById(id).classList.remove('error');
    });
  }
 
  function showError(msg) {
    document.getElementById('errMsg').textContent = msg;
    ['d','m','y'].forEach(function(id) {
      document.getElementById(id).classList.add('error');
    });
  }
 
  function calculate() {
    clearErrors();
 
    var d = parseInt(document.getElementById('d').value);
    var m = parseInt(document.getElementById('m').value);
    var y = parseInt(document.getElementById('y').value);
 
    if (!d || !m || !y) {
      showError('Please fill in day, month and year.'); return;
    }
    if (m < 1 || m > 12) {
      showError('Month must be between 1 and 12.'); return;
    }
    var maxDays = new Date(y, m, 0).getDate();
    if (d < 1 || d > maxDays) {
      showError('This month only has ' + maxDays + ' days.'); return;
    }
    if (y < 1900) {
      showError('Year cannot be before 1900.'); return;
    }
 
    var dob = new Date(y, m - 1, d);
    var now = new Date();
 
    if (dob > now) {
      showError('Date of birth cannot be in the future.'); return;
    }
 
    var years  = now.getFullYear() - dob.getFullYear();
    var months = now.getMonth()    - dob.getMonth();
    var days   = now.getDate()     - dob.getDate();
 
    if (days < 0) {
      months--;
      days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    }
    if (months < 0) {
      years--;
      months += 12;
    }
 
    document.getElementById('resultLine').innerHTML =
      'You are <b>' + years + ' years</b>, <b>' + months + ' months</b> and <b>' + days + ' days</b> old.';
 
    document.getElementById('result').classList.add('show');
  }
const home = function(req, res) {
  res.render('home', { title: 'homepage' });
};
const budget = function(req, res) {
  res.render('budget', { title: 'budget' });
};
const expenses = function(req, res) {     
  res.render('expenses', { title: 'expenses' });
};
const login = function(req, res) {     
  res.render('login', { title: 'login' });
};  

module.exports = {
  home,
  budget,
  expenses,
  login
};